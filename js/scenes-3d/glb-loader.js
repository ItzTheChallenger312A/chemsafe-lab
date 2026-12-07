'use strict';

(function (global) {
  function base64ToArrayBuffer(b64) {
    const bin = atob(b64);
    const len = bin.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes.buffer;
  }

  function getComponentArray(type, buffer, byteOffset, count, numComp) {
    const total = count * numComp;
    switch (type) {
      case 5120: return new Int8Array(buffer, byteOffset, total);
      case 5121: return new Uint8Array(buffer, byteOffset, total);
      case 5122: return new Int16Array(buffer, byteOffset, total);
      case 5123: return new Uint16Array(buffer, byteOffset, total);
      case 5125: return new Uint32Array(buffer, byteOffset, total);
      case 5126: return new Float32Array(buffer, byteOffset, total);
      default: return new Float32Array(buffer, byteOffset, total);
    }
  }

  const TYPE_COUNTS = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 };

  function readAccessor(gltf, binBuffer, accessorIndex) {
    const acc = gltf.accessors[accessorIndex];
    const bv = gltf.bufferViews[acc.bufferView];
    const byteOffset = (bv.byteOffset || 0) + (acc.byteOffset || 0);
    const numComp = TYPE_COUNTS[acc.type] || 1;
    return {
      array: getComponentArray(acc.componentType, binBuffer, byteOffset, acc.count, numComp),
      itemSize: numComp,
      normalized: Boolean(acc.normalized)
    };
  }

  function buildTextures(gltf, binBuffer, THREE) {
    if (!gltf.textures || !gltf.images) return [];
    return gltf.textures.map((texDef) => {
      const imgDef = gltf.images[texDef.source];
      if (!imgDef || imgDef.bufferView === undefined) return null;
      const bv = gltf.bufferViews[imgDef.bufferView];
      const bytes = new Uint8Array(binBuffer, bv.byteOffset || 0, bv.byteLength);
      const blob = new Blob([bytes], { type: imgDef.mimeType || 'image/png' });
      const url = URL.createObjectURL(blob);
      const tex = new THREE.Texture();
      const img = new Image();
      img.onload = () => {
        tex.image = img;
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
        tex.needsUpdate = true;
      };
      img.src = url;
      return tex;
    });
  }

  function buildMaterials(gltf, textures, THREE) {
    if (!gltf.materials || !gltf.materials.length) {
      return [new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.5 })];
    }
    return gltf.materials.map((m) => {
      const pbr = m.pbrMetallicRoughness || {};
      const base = pbr.baseColorFactor || [1, 1, 1, 1];
      const emissive = m.emissiveFactor || [0, 0, 0];
      const alpha = base[3] !== undefined ? base[3] : 1;
      const isTransparent = m.alphaMode === 'BLEND' || alpha < 0.99;
      const baseTex = pbr.baseColorTexture && textures[pbr.baseColorTexture.index]
        ? textures[pbr.baseColorTexture.index]
        : null;

      const matName = (m.name || '').toLowerCase();
      const isGlass = isTransparent && matName.includes('glass');
      const isDomeGlass = isTransparent && matName.includes('domeglass');
      const emissiveTex = m.emissiveTexture && textures[m.emissiveTexture.index]
        ? textures[m.emissiveTexture.index]
        : null;

      return new THREE.MeshStandardMaterial({
        name: m.name || '',
        color: new THREE.Color(base[0], base[1], base[2]),
        map: baseTex,
        metalness: isDomeGlass ? 0.02 : (isGlass ? 0.08 : (pbr.metallicFactor !== undefined ? pbr.metallicFactor : 0.0)),
        roughness: isDomeGlass ? 0.22 : (isGlass ? 0.05 : (pbr.roughnessFactor !== undefined ? pbr.roughnessFactor : 0.6)),
        envMapIntensity: isDomeGlass ? 0.08 : (isGlass ? 1.55 : ((m.name === 'Lab_BenchResin' || (pbr.metallicFactor || 0) > 0.5) ? 1.35 : 0.85)),
        emissive: new THREE.Color(emissive[0], emissive[1], emissive[2]),
        emissiveMap: emissiveTex,
        emissiveIntensity: (m.extensions && m.extensions.KHR_materials_emissive_strength)
          ? m.extensions.KHR_materials_emissive_strength.emissiveStrength
          : 1.0,
        transparent: isTransparent,
        opacity: isDomeGlass ? 0.06 : (isGlass ? Math.max(0.22, alpha) : alpha),
        depthWrite: !isTransparent
      });
    });
  }

  function parseGLB(arrayBuffer, THREE) {
    const view = new DataView(arrayBuffer);
    const magic = view.getUint32(0, true);
    if (magic !== 0x46546c67) {
      throw new Error('Invalid GLB header');
    }

    let offset = 12;
    let gltf = null;
    let binBuffer = null;

    while (offset < arrayBuffer.byteLength) {
      const chunkLength = view.getUint32(offset, true);
      const chunkType = view.getUint32(offset + 4, true);
      const chunkDataOffset = offset + 8;

      if (chunkType === 0x4e4f534a) {
        const jsonBytes = new Uint8Array(arrayBuffer, chunkDataOffset, chunkLength);
        gltf = JSON.parse(new TextDecoder('utf-8').decode(jsonBytes));
      } else if (chunkType === 0x004e4942) {
        binBuffer = arrayBuffer.slice(chunkDataOffset, chunkDataOffset + chunkLength);
      }
      offset += 8 + chunkLength;
    }

    if (!gltf || !binBuffer) {
      throw new Error('Missing GLTF JSON or BIN chunk');
    }

    const textures = buildTextures(gltf, binBuffer, THREE);
    const materials = buildMaterials(gltf, textures, THREE);
    const root = new THREE.Group();
    root.name = 'GLBRoot';

    function buildNode(nodeIdx) {
      const nodeDef = gltf.nodes[nodeIdx];
      let obj;

      if (nodeDef.mesh !== undefined) {
        const meshDef = gltf.meshes[nodeDef.mesh];
        if (meshDef.primitives.length === 1) {
          obj = createPrimitiveMesh(meshDef.primitives[0]);
        } else {
          obj = new THREE.Group();
          meshDef.primitives.forEach((prim) => obj.add(createPrimitiveMesh(prim)));
        }
      } else {
        obj = new THREE.Group();
      }

      obj.name = nodeDef.name || '';
      if (nodeDef.matrix) {
        const m = new THREE.Matrix4().fromArray(nodeDef.matrix);
        m.decompose(obj.position, obj.quaternion, obj.scale);
      } else {
        if (nodeDef.translation) obj.position.fromArray(nodeDef.translation);
        if (nodeDef.rotation) obj.quaternion.fromArray(nodeDef.rotation);
        if (nodeDef.scale) obj.scale.fromArray(nodeDef.scale);
      }

      if (nodeDef.children) {
        nodeDef.children.forEach((childIdx) => obj.add(buildNode(childIdx)));
      }
      return obj;
    }

    function createPrimitiveMesh(prim) {
      const geom = new THREE.BufferGeometry();
      if (prim.attributes.POSITION !== undefined) {
        const pos = readAccessor(gltf, binBuffer, prim.attributes.POSITION);
        geom.setAttribute('position', new THREE.BufferAttribute(pos.array, pos.itemSize, pos.normalized));
      }
      if (prim.attributes.NORMAL !== undefined) {
        const norm = readAccessor(gltf, binBuffer, prim.attributes.NORMAL);
        geom.setAttribute('normal', new THREE.BufferAttribute(norm.array, norm.itemSize, norm.normalized));
      }
      if (prim.attributes.TEXCOORD_0 !== undefined) {
        const uv = readAccessor(gltf, binBuffer, prim.attributes.TEXCOORD_0);
        geom.setAttribute('uv', new THREE.BufferAttribute(uv.array, uv.itemSize, uv.normalized));
      }
      if (prim.indices !== undefined) {
        const idx = readAccessor(gltf, binBuffer, prim.indices);
        geom.setIndex(new THREE.BufferAttribute(idx.array, 1));
      }
      const mat = prim.material !== undefined ? materials[prim.material] : materials[0];
      return new THREE.Mesh(geom, mat);
    }

    const sceneDef = gltf.scenes[gltf.scene || 0];
    (sceneDef.nodes || []).forEach((nodeIdx) => root.add(buildNode(nodeIdx)));
    return root;
  }

  global.OmniLabGLB = {
    loadFromEmbeddedOrUrl: async function (url, THREE) {
      if (global.__OMNILAB_CROSS_GLB_B64__) {
        const buf = base64ToArrayBuffer(global.__OMNILAB_CROSS_GLB_B64__);
        return parseGLB(buf, THREE);
      }
      // Load embedded base64 script lazily only when opened offline via file:// (avoids blocking HTTP startup)
      if (global.location && global.location.protocol === 'file:') {
        await new Promise((resolve, reject) => {
          const s = document.createElement('script');
          s.src = 'js/scenes-3d/lab-cross-data.js';
          s.onload = () => resolve();
          s.onerror = () => reject(new Error('Embedded GLB script load failed'));
          document.head.appendChild(s);
        });
        if (global.__OMNILAB_CROSS_GLB_B64__) {
          return parseGLB(base64ToArrayBuffer(global.__OMNILAB_CROSS_GLB_B64__), THREE);
        }
      }
      const res = await fetch(url);
      const buf = await res.arrayBuffer();
      return parseGLB(buf, THREE);
    }
  };
})(window);
