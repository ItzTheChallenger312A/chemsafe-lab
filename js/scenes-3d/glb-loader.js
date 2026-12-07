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

  function buildTextureGetter(gltf, binBuffer, THREE, maxAnisotropy) {
    if (!gltf.textures || !gltf.images) return () => null;
    const cache = new Map();
    const aniso = Math.min(8, Math.max(1, maxAnisotropy || 4));
    return function getTex(texInfo, isSRGB) {
      if (!texInfo || texInfo.index === undefined) return null;
      const texDef = gltf.textures[texInfo.index];
      if (!texDef) return null;
      const srcIdx = texDef.source;
      const key = `${srcIdx}:${isSRGB ? 'srgb' : 'lin'}`;
      if (cache.has(key)) return cache.get(key);

      const imgDef = gltf.images[srcIdx];
      if (!imgDef || imgDef.bufferView === undefined) return null;
      const bv = gltf.bufferViews[imgDef.bufferView];
      const bytes = new Uint8Array(binBuffer, bv.byteOffset || 0, bv.byteLength);
      const blob = new Blob([bytes], { type: imgDef.mimeType || 'image/png' });
      const url = URL.createObjectURL(blob);
      const tex = new THREE.Texture();
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.anisotropy = aniso;
      tex.generateMipmaps = true;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      if (isSRGB && THREE.SRGBColorSpace) {
        tex.colorSpace = THREE.SRGBColorSpace;
      } else if (!isSRGB && THREE.NoColorSpace) {
        tex.colorSpace = THREE.NoColorSpace;
      }
      const img = new Image();
      img.onload = () => {
        tex.image = img;
        tex.needsUpdate = true;
        URL.revokeObjectURL(url);
      };
      img.src = url;
      cache.set(key, tex);
      return tex;
    };
  }

  function buildMaterials(gltf, getTex, THREE) {
    if (!gltf.materials || !gltf.materials.length) {
      return [new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.5 })];
    }
    const PhysMat = THREE.MeshPhysicalMaterial || THREE.MeshStandardMaterial;
    return gltf.materials.map((m) => {
      const pbr = m.pbrMetallicRoughness || {};
      const base = pbr.baseColorFactor || [1, 1, 1, 1];
      const emissive = m.emissiveFactor || [0, 0, 0];
      const alpha = base[3] !== undefined ? base[3] : 1;
      const isTransparent = m.alphaMode === 'BLEND' || alpha < 0.99;
      const baseTex = getTex(pbr.baseColorTexture, true);
      const mrTex = getTex(pbr.metallicRoughnessTexture, false);
      const normTex = getTex(m.normalTexture, false);
      const occTex = getTex(m.occlusionTexture, false);
      const emissiveTex = getTex(m.emissiveTexture, true);

      const matName = (m.name || '').toLowerCase();
      const isGlass = isTransparent && matName.includes('glass');
      const isDomeGlass = isTransparent && matName.includes('domeglass');
      const isHallFloor = matName.includes('hall_epoxyfloor');
      const isObsidianFloor = matName.includes('obsidianfloor');
      const isEpoxyFloor = isHallFloor || isObsidianFloor || matName.includes('epoxyfloor');
      const isTealPaint = matName.includes('tealframe') || matName.includes('tealpipe');
      const isBenchResin = matName.includes('benchresin');
      const isWeatheredSteel = matName.includes('weatheredsteel');

      const defaultMetal = mrTex ? 1.0 : 0.0;
      const defaultRough = mrTex ? 1.0 : 0.6;
      const metalVal = isDomeGlass ? 0.02 : (isGlass ? 0.04 : (pbr.metallicFactor !== undefined ? pbr.metallicFactor : defaultMetal));
      const roughVal = isDomeGlass ? 0.22 : (isGlass ? 0.04 : (pbr.roughnessFactor !== undefined ? pbr.roughnessFactor : defaultRough));

      const params = {
        name: m.name || '',
        color: new THREE.Color(base[0], base[1], base[2]),
        map: baseTex,
        metalness: metalVal,
        roughness: roughVal,
        roughnessMap: mrTex,
        metalnessMap: mrTex,
        normalMap: normTex,
        aoMap: occTex,
        envMapIntensity: isDomeGlass
          ? 0.08
          : isGlass
            ? 1.75
            : isHallFloor
              ? 1.25
              : isObsidianFloor
                ? 1.20
                : isEpoxyFloor
                  ? 1.05
                  : isWeatheredSteel
                    ? 1.05
                    : isTealPaint
                      ? 0.92
                      : isBenchResin
                        ? 0.88
                        : (metalVal > 0.5 ? 1.15 : 0.78),
        emissive: new THREE.Color(emissive[0], emissive[1], emissive[2]),
        emissiveMap: emissiveTex,
        emissiveIntensity: (m.extensions && m.extensions.KHR_materials_emissive_strength)
          ? m.extensions.KHR_materials_emissive_strength.emissiveStrength
          : 1.0,
        transparent: isTransparent,
        opacity: isDomeGlass ? 0.06 : (isGlass ? Math.max(0.14, alpha) : alpha),
        depthWrite: !isTransparent
      };

      if (normTex && m.normalTexture && m.normalTexture.scale !== undefined) {
        params.normalScale = new THREE.Vector2(m.normalTexture.scale, m.normalTexture.scale);
      }

      if (PhysMat === THREE.MeshPhysicalMaterial && ((isGlass && !isDomeGlass) || isEpoxyFloor || isTealPaint || isBenchResin)) {
        if (isGlass && !isDomeGlass) {
          params.clearcoat = 1.0;
          params.clearcoatRoughness = 0.04;
          params.reflectivity = 0.92;
        } else if (isHallFloor || isObsidianFloor) {
          params.clearcoat = 0.70;
          params.clearcoatRoughness = 0.16;
          params.reflectivity = 0.65;
        } else if (isEpoxyFloor) {
          params.clearcoat = 0.52;
          params.clearcoatRoughness = 0.22;
        } else if (isTealPaint) {
          params.clearcoat = 0.28;
          params.clearcoatRoughness = 0.26;
        } else if (isBenchResin) {
          params.clearcoat = 0.24;
          params.clearcoatRoughness = 0.30;
        }
        return new PhysMat(params);
      }

      return new THREE.MeshStandardMaterial(params);
    });
  }

  function parseGLB(arrayBuffer, THREE, maxAnisotropy) {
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

    const getTex = buildTextureGetter(gltf, binBuffer, THREE, maxAnisotropy);
    const materials = buildMaterials(gltf, getTex, THREE);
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
    loadFromEmbeddedOrUrl: async function (url, THREE, maxAnisotropy) {
      const embedded = global.__OMNILAB_CROSS_GLB_B64__ || global.__LAB_CROSS_GLB_BASE64__;
      if (embedded) {
        const buf = base64ToArrayBuffer(embedded);
        return parseGLB(buf, THREE, maxAnisotropy);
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
        const lateEmbedded = global.__OMNILAB_CROSS_GLB_B64__ || global.__LAB_CROSS_GLB_BASE64__;
        if (lateEmbedded) {
          return parseGLB(base64ToArrayBuffer(lateEmbedded), THREE, maxAnisotropy);
        }
      }
      const res = await fetch(url);
      const buf = await res.arrayBuffer();
      return parseGLB(buf, THREE, maxAnisotropy);
    }
  };
})(window);
