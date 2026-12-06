const IM = window.IM || {};
const STUDENT = { name: "Kith Ricarte", section: "BSCS-4A", repo: "https://github.com/kith030" };
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  R = {};
/* ---------- content from the lab reports ---------- */
const L = [
  {
    i: "🍎",
    t: "Image Manipulation",
    s: "Pixels, grayscale, crop, resize & rotate with OpenCV",
    o: "Learn how a digital image is stored as an array of pixel values (BGR in OpenCV) and make basic changes to it.",
    f: [
      ["l1_1", "Figure 1. Original color image"],
      ["l1_2", "Figure 2. Grayscale image"],
      ["l1_3", "Figure 3. Pixel area before editing"],
      ["l1_4", "Figure 4. Pixel area after editing"],
      ["l1_5", "Figure 5. Cropped image (310 × 305)"],
      ["l1_6", "Figure 6. Resized to 212 × 211"],
      ["l1_7", "Figure 7. Resized to 638 × 633"],
      ["l1_8", "Figure 8. Rotated 90° clockwise"],
    ],
    code: "img = cv2.imread('apple.png')           # shape (422, 425, 3)\ngray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)  # shape (422, 425)\nchanged = img.copy(); changed[220, 212] = [0, 255, 0]\ncrop = img[110:415, 80:390]\nsmall = cv2.resize(img, (212, 211))\nrotated = cv2.rotate(img, cv2.ROTATE_90_CLOCKWISE)",
    qa: [
      [
        "How are digital images represented and changed?",
        "Images are arrays of pixel values. Cropping selects an area, resizing changes the number of pixels and rotating changes orientation.",
      ],
      [
        "Why do pixel values and color channels matter?",
        "They control brightness and color. If the BGR channel order is mixed up, colors look wrong.",
      ],
      [
        "Where is image processing used in real life?",
        "Photo editing, document scanning, medical imaging and preparing pictures for face detection or object recognition.",
      ],
    ],
    c: "OpenCV reads images as arrays that can be read and edited pixel by pixel, which is the foundation for every later activity.",
    d: `<div class=ctl><select id=o1><option value=gray>Grayscale</option><option value=pix>Change one pixel (zoomed)</option><option value=crop>Crop</option><option value=rs>Resize</option><option value=rot>Rotate 90° clockwise</option></select><label>Scale <input id=s1 type=range min=.25 max=2 step=.05 value=1></label></div><div class=cv><figure><canvas id=a1></canvas><figcaption>Input</figcaption></figure><figure><canvas id=b1></canvas><figcaption>Result</figcaption></figure></div><p class=info id=i1></p>`,
  },
  {
    i: "✏️",
    t: "Sobel & Canny Edges",
    s: "Gradient-based vs. thresholded edge detection",
    o: "Find edges using Sobel and Canny, then compare the results.",
    f: [["l2_1", "Figure 1. Original sample image, Sobel result and Canny result"]],
    code: "blur = cv2.GaussianBlur(img, (3, 3), 0)\nsobel_x = cv2.Sobel(blur, cv2.CV_64F, 1, 0, ksize=3)\nsobel_y = cv2.Sobel(blur, cv2.CV_64F, 0, 1, ksize=3)\nsobel = cv2.magnitude(sobel_x, sobel_y)\ncanny = cv2.Canny(blur, 100, 200)",
    qa: [
      [
        "Difference between the Sobel and Canny edge maps?",
        "Sobel measures brightness change along x and y and gives a grayscale map with thicker edges. Canny adds non-maximum suppression and two thresholds for thin, sharp outlines. On the apple, Canny made the boundary, stem and leaf clearer.",
      ],
      [
        "Observations",
        "With thresholds 100/200, 2,367 pixels formed the Canny edge map. The glossy highlight and surface dots created extra responses, mostly in Sobel.",
      ],
    ],
    c: "Sobel is useful for checking brightness changes; Canny is better for thin object outlines. Preprocessing matters because texture and highlights create unwanted edges.",
    d: `<div class=ctl><label>Blur passes <input id=bl2 type=range min=0 max=4 value=1></label><label>Low <input id=lo2 type=range min=0 max=255 value=100></label><label>High <input id=hi2 type=range min=0 max=255 value=200></label></div><div class=cv><figure><canvas id=a2></canvas><figcaption>Grayscale</figcaption></figure><figure><canvas id=b2></canvas><figcaption>Sobel magnitude</figcaption></figure><figure><canvas id=c2></canvas><figcaption>Canny</figcaption></figure></div><p class=info id=i2></p>`,
  },
  {
    i: "🌗",
    t: "Histogram Equalization",
    s: "Global equalization, CLAHE and linear contrast",
    o: "Improve contrast with global equalization, CLAHE and linear adjustment, and compare histograms.",
    f: [
      ["l3_1", "Figure 1. Input vs. global equalization, CLAHE and linear adjustment"],
      ["l3_2", "Figure 2. Histograms before and after enhancement"],
      ["l3_3", "Figure 3. Color image before/after luminance equalization"],
    ],
    code: "global_eq = cv2.equalizeHist(low_contrast)\nclahe = cv2.createCLAHE(clipLimit=2.0,\n                        tileGridSize=(8, 8)).apply(low_contrast)\nlinear = cv2.convertScaleAbs(low_contrast, alpha=1.5, beta=-45)",
    qa: [
      [
        "What is histogram equalization?",
        "A technique that redistributes pixel intensities to improve overall contrast.",
      ],
      [
        "Why do we need it?",
        "It makes details visible when an image is too dark, too bright or uses a narrow range of gray levels.",
      ],
      [
        "How does it work?",
        "It counts how often each intensity appears, builds a cumulative distribution and maps old intensities to new ones across the full range.",
      ],
      [
        "How does CLAHE work?",
        "It splits the image into tiles, equalizes each one, clips histogram peaks to limit amplification and blends the tiles smoothly.",
      ],
      [
        "Real-world application?",
        "Low-contrast medical images or security footage. Enhancement can also amplify noise, so results need careful interpretation.",
      ],
    ],
    c: "No single method is best for every image. Global equalization changes the whole picture, while CLAHE suits uneven lighting. (Report: std. dev. 34.94 → 81.38 global, 49.52 CLAHE.)",
    d: `<div class=ctl><label><input id=lw3 type=checkbox> Reduce contrast first</label><label>CLAHE clip <input id=cl3 type=range min=1 max=8 step=.5 value=2></label><label>α <input id=al3 type=range min=.5 max=3 step=.1 value=1.5></label><label>β <input id=be3 type=range min=-100 max=100 value=-45></label></div><div class=cv id=g3></div><p class=info id=i3></p>`,
  },
  {
    i: "📍",
    t: "Feature Detection",
    s: "Keypoints, descriptors and the Hessian threshold",
    o: "Detect and compare local keypoints (SURF, SIFT, ORB) and understand how descriptors help match images.",
    f: [["l4_1", "Figure 1. SIFT and ORB matches on the rotated sample image"]],
    code: "sift = cv2.SIFT_create(nfeatures=700)\norb = cv2.ORB_create(nfeatures=700)\nkp1, des1 = sift.detectAndCompute(image1, None)\nkp2, des2 = sift.detectAndCompute(image2, None)\nknn = cv2.BFMatcher(cv2.NORM_L2).knnMatch(des1, des2, k=2)\ngood = [m for m, n in knn if m.distance < 0.76 * n.distance]",
    qa: [
      [
        "Effect of the Hessian threshold?",
        "A higher threshold keeps only stronger responses, so fewer keypoints. A lower one finds more, including weaker, less reliable points.",
      ],
      [
        "What are descriptors for?",
        "They numerically describe the area around a keypoint so the same scene can be compared across images despite viewpoint or size changes.",
      ],
      [
        "SURF vs. SIFT vs. ORB?",
        "SURF and SIFT use floating-point descriptors for robust matching; ORB uses compact binary descriptors and is usually lighter and faster. Real speed and accuracy should be measured.",
      ],
    ],
    c: "Keypoints locate distinctive parts of an image and descriptors let them be matched. SIFT found 300 good matches (ORB: 436) on the rotated sample. SURF needs an OpenCV build with nonfree enabled, so it was not labeled as tested.",
    d: `<div class=note>This browser demo uses a <b>determinant-of-Hessian detector</b>, the idea behind SURF’s keypoint stage. It is not full SURF, SIFT or ORB.</div><div class=ctl><label>Hessian threshold 10^<input id=th4 type=range min=1 max=4.5 step=.1 value=2.5></label><label>Rotate copy <select id=rt4><option value=1>90° CW</option><option value=2>180°</option><option value=3>270° CW</option></select></label></div><div class=cv><figure><canvas id=a4></canvas><figcaption>Original</figcaption></figure><figure><canvas id=b4></canvas><figcaption>Rotated copy</figcaption></figure></div><p class=info id=i4></p>`,
  },
  {
    i: "🧑‍🦱",
    t: "PCA & Eigenfaces",
    s: "Dimensionality reduction and variance",
    o: "Reduce features with PCA, display eigenfaces, measure explained variance and recognize faces with an SVM.",
    f: [
      ["l5_1", "Figure 1. First 12 PCA eigenfaces (portrait demonstration)"],
      ["l5_2", "Figure 2. Cumulative explained variance"],
    ],
    code: "pca = PCA(n_components=150, svd_solver='randomized',\n          whiten=True, random_state=42)\nX_train_pca = pca.fit_transform(X_train)\nX_test_pca = pca.transform(X_test)\neigenfaces = pca.components_.reshape((150, h, w))\nclf = SVC(kernel='rbf', class_weight='balanced')\nclf.fit(X_train_pca, y_train)",
    qa: [
      [
        "Components for 90% variance?",
        "In the portrait demonstration 16 components reach 90% and 35 explain about 96.75%. The LFW value comes from running the Colab notebook.",
      ],
      [
        "First vs. last eigenfaces?",
        "Early components capture broad variation such as lighting and head shape; later ones capture finer local contrasts.",
      ],
      [
        "What is whitening?",
        "It scales each component to unit variance so high-variance directions do not dominate the RBF SVM distances. It can also amplify noise.",
      ],
      [
        "Why do eigenface models fail?",
        "Lighting, head angle, expression, glasses and occlusion move faces away from the learned representation.",
      ],
      [
        "Why reduce dimensions?",
        "Faster processing, less noise and less overfitting when samples are fewer than features.",
      ],
      [
        "First vs. second component?",
        "The first captures the greatest variance; the second captures the most remaining variance while being perpendicular to it.",
      ],
      [
        "Why center the data?",
        "So PCA measures variation around the average face, not overall brightness.",
      ],
    ],
    c: "PCA summarizes high-dimensional images with fewer features that can feed a classifier. Exact LFW accuracy must be confirmed from the Colab run.",
    d: `<div class=note>Live demo: PCA applied to the <b>columns of any grayscale image</b> to show compression. The LFW face-recognition experiment runs in the Colab notebook.</div><div class=ctl><label>Components <input id=k5 type=range min=1 max=40 value=8></label></div><div class=cv><figure><canvas id=a5></canvas><figcaption>Original</figcaption></figure><figure><canvas id=b5></canvas><figcaption>Reconstruction</figcaption></figure><figure><canvas id=c5 width=300 height=150></canvas><figcaption>Cumulative variance</figcaption></figure></div><p class=info id=i5></p>`,
  },
  {
    i: "🐕",
    t: "YOLOv11 Detection",
    s: "Object detection, annotation format and evaluation",
    o: "Understand how a pretrained YOLO model detects objects, prepare an annotated dataset and train and evaluate a custom model.",
    f: [["l6_1", "Figure 1. Manual bounding-box annotation (not a model prediction)"]],
    code: "from ultralytics import YOLO\nmodel = YOLO('yolo11n.pt')\nresults = model.predict('sample_dog.jpg', conf=0.25, save=True)\n\ntrained = YOLO('yolo11n.pt')\ntrained.train(data='data.yaml', epochs=100, imgsz=640)\nmetrics = trained.val(data='data.yaml')\nprint('mAP50:', metrics.box.map50)",
    qa: [
      [
        "Object detection vs. image classification?",
        "Classification gives one label for the whole image (“traffic scene”). Detection locates each object with a box and confidence, for example two cars, a person and a traffic light.",
      ],
      [
        "Annotation format",
        "One .txt per image: class_id x_center y_center width height, scaled from 0 to 1.",
      ],
    ],
    c: "YOLO predicts both category and location. Accuracy claims should come from real validation results, since no custom training was run for this report.",
    d: `<div class=note>Draw bounding boxes and the page generates the <b>YOLO label file</b> and <b>data.yaml</b>. Model inference runs in the Colab notebook.</div><div class=ctl><label>Classes <input id=k6 value="dog,cat" style="width:130px"></label><label>Box class <select id=c6></select></label><button class=b id=u6>Undo</button><button class=b id=x6>Clear</button><button class=b id=y6b>Copy labels</button></div><div class=cv style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))"><figure><canvas id=a6 style="touch-action:none;cursor:crosshair"></canvas><figcaption>Drag on the image to draw a box</figcaption></figure><div><pre id=y6 style="min-height:90px"></pre><pre id=d6 style="margin-top:10px"></pre></div></div>`,
  },
  {
    i: "🧩",
    t: "Image Segmentation",
    s: "Thresholding, region growing and contours",
    o: "Apply thresholding, region-based, edge-based and semantic segmentation and compare how each separates objects from the background.",
    f: [
      ["l7_1", "Figure 1. Thresholding, region growing, watershed and edge-based outputs"],
      ["l7_2", "Figure 2. Hand-labeled class-mask illustration (not a DeepLabV3 prediction)"],
    ],
    code: "_, otsu = cv2.threshold(img, 0, 255,\n    cv2.THRESH_BINARY + cv2.THRESH_OTSU)\nadaptive = cv2.adaptiveThreshold(img, 255,\n    cv2.ADAPTIVE_THRESH_GAUSSIAN_C, cv2.THRESH_BINARY, 31, -4)\nedges = cv2.Canny(img, 80, 150)\ncontours, _ = cv2.findContours(edges,\n    cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)",
    qa: [
      [
        "Thresholding",
        "Separates pixels by intensity. Simple and quick on high-contrast images; shadows and uneven lighting break it.",
      ],
      [
        "Region-based",
        "Groups similar neighbors (region growing) or uses markers (watershed). Gives connected areas; depends on seeds and can over-segment noise.",
      ],
      [
        "Edge-based",
        "Uses brightness changes to outline objects. Clear shapes when boundaries are strong; weak edges and noise cause gaps.",
      ],
      [
        "Semantic",
        "A trained model labels every pixel (person, road, background). Detailed scene understanding, but needs labeled data and compute.",
      ],
    ],
    c: "Simple methods work on uncomplicated images; natural scenes need advanced approaches. In the report, Otsu gave a threshold of 83 and an IoU of 0.101 against the snout mask.",
    d: `<div class=ctl><select id=m7><option value=otsu>Otsu threshold</option><option value=ad>Adaptive threshold</option><option value=rg>Region growing (click the input)</option><option value=ed>Edge contours (Canny)</option></select><label>Tolerance <input id=t7 type=range min=2 max=80 value=25></label></div><div class=cv><figure><canvas id=a7 style="cursor:crosshair"></canvas><figcaption>Input (click to set seed)</figcaption></figure><figure><canvas id=b7></canvas><figcaption>Segmentation</figcaption></figure></div><p class=info id=i7></p>`,
  },
];
/* ---------- image helpers ---------- */
let SRC = new Image();
SRC.onload = () => dispatchEvent(new Event("src"));
SRC.src = IM.apple || mk();
let custom = 0,
  SKEY = "apple";
const SAMPLE = [0, "apple", "apple", "astro", "astro", "astro", "dog", "dogill"];
function setSample(k) {
  SKEY = k;
  SRC = new Image();
  SRC.onload = () => dispatchEvent(new Event("src"));
  SRC.src = IM[k] || mk();
}
function mk() {
  const c = document.createElement("canvas");
  c.width = c.height = 300;
  const x = c.getContext("2d");
  x.fillStyle = "#ddd";
  x.fillRect(0, 0, 300, 300);
  x.fillStyle = "#c33";
  x.beginPath();
  x.arc(150, 160, 90, 0, 7);
  x.fill();
  x.fillStyle = "#272";
  x.fillRect(145, 50, 10, 40);
  x.fillStyle = "#38f";
  x.fillRect(30, 30, 70, 70);
  return c.toDataURL();
}
function up(f) {
  custom = 1;
  const r = new FileReader();
  r.onload = () => {
    SRC = new Image();
    SRC.onload = () => dispatchEvent(new Event("src"));
    SRC.src = r.result;
  };
  r.readAsDataURL(f);
}
function data(max = 360) {
  const s = Math.min(1, max / SRC.width),
    w = Math.round(SRC.width * s),
    h = Math.round(SRC.height * s),
    c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const x = c.getContext("2d");
  x.drawImage(SRC, 0, 0, w, h);
  return x.getImageData(0, 0, w, h);
}
const show = (c, d) => {
  c.width = d.width;
  c.height = d.height;
  c.getContext("2d").putImageData(d, 0, 0);
};
function gray(d) {
  const g = new Float32Array(d.width * d.height);
  for (let i = 0; i < g.length; i++)
    g[i] = 0.299 * d.data[4 * i] + 0.587 * d.data[4 * i + 1] + 0.114 * d.data[4 * i + 2];
  return g;
}
function img(a, w, h) {
  const d = new ImageData(w, h);
  for (let i = 0; i < a.length; i++) {
    const v = Math.max(0, Math.min(255, a[i]));
    d.data.set([v, v, v, 255], 4 * i);
  }
  return d;
}
function conv(a, w, h, k) {
  const o = new Float32Array(a.length);
  for (let y = 1; y < h - 1; y++)
    for (let x = 1; x < w - 1; x++) {
      let s = 0,
        j = 0;
      for (let dy = -1; dy < 2; dy++)
        for (let dx = -1; dx < 2; dx++) s += a[(y + dy) * w + x + dx] * k[j++];
      o[y * w + x] = s;
    }
  return o;
}
const GB = [1, 2, 1, 2, 4, 2, 1, 2, 1].map((v) => v / 16),
  SX = [-1, 0, 1, -2, 0, 2, -1, 0, 1],
  SY = [-1, -2, -1, 0, 0, 0, 1, 2, 1];
function blur(a, w, h, n) {
  for (let i = 0; i < n; i++) a = conv(a, w, h, GB);
  return a;
}
function sobel(a, w, h) {
  const x = conv(a, w, h, SX),
    y = conv(a, w, h, SY);
  return { m: x.map((v, i) => Math.hypot(v, y[i])), x, y };
}
function canny(a, w, h, lo, hi) {
  const { m, x, y } = sobel(a, w, h),
    n = new Float32Array(m.length),
    o = new Uint8Array(m.length),
    st = [];
  for (let j = 1; j < h - 1; j++)
    for (let i = 1; i < w - 1; i++) {
      const p = j * w + i;
      let t = (Math.atan2(y[p], x[p]) * 180) / Math.PI;
      if (t < 0) t += 180;
      const d = t < 22.5 || t >= 157.5 ? 1 : t < 67.5 ? w + 1 : t < 112.5 ? w : w - 1;
      if (m[p] >= m[p - d] && m[p] >= m[p + d]) n[p] = m[p];
    }
  for (let p = 0; p < n.length; p++)
    if (n[p] >= hi) {
      o[p] = 255;
      st.push(p);
    }
  while (st.length) {
    const p = st.pop();
    for (const d of [-1, 1, -w, w, -w - 1, -w + 1, w - 1, w + 1]) {
      const q = p + d;
      if (q >= 0 && q < n.length && !o[q] && n[q] >= lo) {
        o[q] = 255;
        st.push(q);
      }
    }
  }
  return o;
}
function otsu(g) {
  const h = new Float32Array(256);
  g.forEach((v) => h[v | 0]++);
  const n = g.length;
  let s = 0,
    sb = 0,
    wb = 0,
    b = 0,
    t = 0;
  for (let i = 0; i < 256; i++) s += i * h[i];
  for (let i = 0; i < 256; i++) {
    wb += h[i];
    if (!wb) continue;
    const wf = n - wb;
    if (!wf) break;
    sb += i * h[i];
    const d = sb / wb - (s - sb) / wf,
      v = wb * wf * d * d;
    if (v > b) {
      b = v;
      t = i;
    }
  }
  return t;
}
const sd = (a) => {
  let m = 0,
    v = 0;
  a.forEach((x) => (m += x));
  m /= a.length;
  a.forEach((x) => (v += (x - m) ** 2));
  return Math.sqrt(v / a.length);
};
function hist(c, a) {
  c.width = 256;
  c.height = 70;
  const x = c.getContext("2d"),
    h = new Float32Array(256);
  a.forEach((v) => h[Math.max(0, Math.min(255, v | 0))]++);
  const m = Math.max(...h);
  x.fillStyle = "#7c8cff";
  h.forEach((v, i) => x.fillRect(i, 70 - (70 * v) / m, 1, 70));
}
/* ---------- Lab 1 ---------- */
R[1] = () => {
  const d = data(420),
    w = d.width,
    h = d.height,
    a = $("#a1"),
    b = $("#b1");
  show(a, d);
  const o = $("#o1").value,
    s = +$("#s1").value,
    x = b.getContext("2d");
  let t = `original shape: (${h}, ${w}, 3)`;
  if (o == "gray") {
    show(b, img(gray(d), w, h));
    t = `grayscale shape: (${h}, ${w}) — one brightness value per pixel`;
  } else if (o == "pix") {
    const px = w >> 1,
      py = h >> 1,
      i = 4 * (py * w + px);
    b.width = b.height = 252;
    const y = b.getContext("2d");
    y.imageSmoothingEnabled = false;
    y.drawImage(a, px - 10, py - 10, 21, 21, 0, 0, 252, 252);
    y.fillStyle = "#0f0";
    y.fillRect(120, 120, 12, 12);
    t = `img[${py}, ${px}] BGR [${d.data[i + 2]}, ${d.data[i + 1]}, ${d.data[i]}] → [0, 255, 0]`;
  } else if (o == "crop") {
    const sx = Math.round(w * 0.19),
      sy = Math.round(h * 0.26),
      cw = Math.round(w * 0.73),
      ch = Math.round(h * 0.72);
    b.width = cw;
    b.height = ch;
    b.getContext("2d").drawImage(a, sx, sy, cw, ch, 0, 0, cw, ch);
    t = `cropped to ${cw} × ${ch} (img[${sy}:${sy + ch}, ${sx}:${sx + cw}])`;
  } else if (o == "rs") {
    const nw = Math.round(w * s),
      nh = Math.round(h * s);
    b.width = nw;
    b.height = nh;
    b.getContext("2d").drawImage(a, 0, 0, nw, nh);
    t = `resized to ${nw} × ${nh} (scale ${s})`;
  } else {
    b.width = h;
    b.height = w;
    x.translate(h, 0);
    x.rotate(Math.PI / 2);
    x.drawImage(a, 0, 0);
    t = `rotated 90° CW: ${h} × ${w} — width and height switch places`;
  }
  $("#i1").textContent = t;
};
/* ---------- Lab 2 ---------- */
R[2] = () => {
  const d = data(380),
    w = d.width,
    h = d.height,
    g = blur(gray(d), w, h, +$("#bl2").value),
    { m } = sobel(g, w, h),
    mx = Math.max(...m),
    c = canny(g, w, h, +$("#lo2").value, +$("#hi2").value);
  show($("#a2"), img(gray(d), w, h));
  show(
    $("#b2"),
    img(
      m.map((v) => (v * 255) / mx),
      w,
      h,
    ),
  );
  show($("#c2"), img(c, w, h));
  $("#i2").textContent =
    `${w} × ${h} px · Canny edge pixels: ${c.filter((v) => v).length.toLocaleString()} (report: 2,367 at 100/200)`;
};
/* ---------- Lab 3 ---------- */
function geq(a) {
  const h = new Float32Array(256);
  a.forEach((v) => h[v | 0]++);
  const c = [];
  let s = 0;
  h.forEach((v, i) => (c[i] = s += v));
  const m = c.find((v) => v > 0),
    n = a.length,
    k = n - m || 1;
  return a.map((v) => (255 * (c[v | 0] - m)) / k);
}
function clahe(a, w, h, clip, T) {
  const tw = Math.ceil(w / T),
    th = Math.ceil(h / T),
    Ls = [];
  for (let ty = 0; ty < T; ty++)
    for (let tx = 0; tx < T; tx++) {
      const hs = new Float32Array(256);
      let n = 0;
      for (let y = ty * th; y < Math.min(h, ty * th + th); y++)
        for (let x = tx * tw; x < Math.min(w, tx * tw + tw); x++) {
          hs[a[y * w + x] | 0]++;
          n++;
        }
      const lim = Math.max(1, (clip * n) / 256);
      let ex = 0;
      for (let i = 0; i < 256; i++)
        if (hs[i] > lim) {
          ex += hs[i] - lim;
          hs[i] = lim;
        }
      let c = 0;
      const lut = new Float32Array(256);
      for (let i = 0; i < 256; i++) {
        c += hs[i] + ex / 256;
        lut[i] = (255 * c) / (n || 1);
      }
      Ls.push(lut);
    }
  const o = new Float32Array(a.length),
    cl = (v, m) => Math.max(0, Math.min(m, v));
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const fy = (y + 0.5) / th - 0.5,
        fx = (x + 0.5) / tw - 0.5,
        y0 = cl(Math.floor(fy), T - 1),
        x0 = cl(Math.floor(fx), T - 1),
        y1 = Math.min(T - 1, y0 + 1),
        x1 = Math.min(T - 1, x0 + 1),
        wy = cl(fy - y0, 1),
        wx = cl(fx - x0, 1),
        v = a[y * w + x] | 0;
      o[y * w + x] =
        (1 - wy) * ((1 - wx) * Ls[y0 * T + x0][v] + wx * Ls[y0 * T + x1][v]) +
        wy * ((1 - wx) * Ls[y1 * T + x0][v] + wx * Ls[y1 * T + x1][v]);
    }
  return o;
}
R[3] = () => {
  const d = data(260),
    w = d.width,
    h = d.height;
  let g = gray(d);
  if ($("#lw3").checked) g = g.map((v) => 0.4 * (v - 128) + 128);
  g = g.map((v) => Math.round(Math.max(0, Math.min(255, v))));
  const out = [
    ["Input", g],
    ["Global equalization", geq(g)],
    ["CLAHE", clahe(g, w, h, +$("#cl3").value, 8)],
    ["Linear α·x+β", g.map((v) => +$("#al3").value * v + +$("#be3").value)],
  ];
  const G = $("#g3");
  if (!G.children.length)
    G.innerHTML = out
      .map(
        (_, i) =>
          `<figure><canvas id=p3${i}></canvas><br><canvas id=h3${i}></canvas><figcaption></figcaption></figure>`,
      )
      .join("");
  out.forEach(([n, a], i) => {
    show($("#p3" + i), img(a, w, h));
    hist($("#h3" + i), a);
    G.children[i].lastChild.textContent =
      `${n} · σ=${sd(a.map((v) => Math.max(0, Math.min(255, v)))).toFixed(1)}`;
  });
  $("#i3").textContent =
    "σ = intensity standard deviation (a rough contrast indicator, not a complete quality measure)";
};
/* ---------- Lab 4 ---------- */
const rm = (k, x, y, w, h) =>
  k == 1 ? [h - 1 - y, x] : k == 2 ? [w - 1 - x, h - 1 - y] : [y, w - 1 - x];
function rot(a, w, h, k) {
  const W = k == 2 ? w : h,
    o = new Float32Array(a.length);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const [X, Y] = rm(k, x, y, w, h);
      o[Y * W + X] = a[y * w + x];
    }
  return o;
}
function kps(a, w, h, t) {
  const g = blur(a, w, h, 2),
    R = new Float32Array(a.length);
  for (let y = 2; y < h - 2; y++)
    for (let x = 2; x < w - 2; x++) {
      const p = y * w + x;
      R[p] =
        (g[p + 1] - 2 * g[p] + g[p - 1]) * (g[p + w] - 2 * g[p] + g[p - w]) -
        ((g[p + w + 1] - g[p + w - 1] - g[p - w + 1] + g[p - w - 1]) / 4) ** 2;
    }
  const P = [];
  for (let y = 5; y < h - 5; y++)
    for (let x = 5; x < w - 5; x++) {
      const v = R[y * w + x];
      if (v < t) continue;
      let m = 1;
      for (let dy = -2; dy < 3 && m; dy++)
        for (let dx = -2; dx < 3; dx++)
          if (R[(y + dy) * w + x + dx] > v) {
            m = 0;
            break;
          }
      if (m) P.push([x, y]);
    }
  return P;
}
function dots(c, a, w, h, P) {
  show(c, img(a, w, h));
  const x = c.getContext("2d");
  x.strokeStyle = "#ff3d71";
  x.lineWidth = 1.5;
  P.forEach(([i, j]) => {
    x.beginPath();
    x.arc(i, j, 4, 0, 7);
    x.stroke();
  });
}
R[4] = () => {
  const d = data(300),
    w = d.width,
    h = d.height,
    a = gray(d),
    k = +$("#rt4").value,
    t = 10 ** $("#th4").value,
    W = k == 2 ? w : h,
    H = k == 2 ? h : w,
    b = rot(a, w, h, k),
    P = kps(a, w, h, t),
    Q = kps(b, W, H, t);
  dots($("#a4"), a, w, h, P);
  dots($("#b4"), b, W, H, Q);
  const S = new Set(Q.map((p) => p + ""));
  let hit = 0;
  P.forEach(([x, y]) => {
    const [X, Y] = rm(k, x, y, w, h);
    for (let i = -1; i < 2; i++)
      for (let j = -1; j < 2; j++)
        if (S.has([X + i, Y + j] + "")) ((hit = hit || 0), (hit += i == 0 && j == 0 ? 1 : 0));
  });
  $("#i4").textContent =
    `threshold ≈ ${Math.round(t).toLocaleString()} · keypoints: ${P.length} (original), ${Q.length} (rotated) · same location in both: ${P.length ? Math.round((100 * hit) / P.length) : 0}%`;
};
/* ---------- Lab 5 ---------- */
let PC = null;
addEventListener("src", () => (PC = null));
function mkpca() {
  const d = data(140),
    w = d.width,
    h = d.height,
    a = gray(d),
    mu = new Float32Array(w),
    X = new Float32Array(a.length),
    K = 40,
    C = Array.from({ length: w }, () => new Float32Array(w)),
    V = [],
    E = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) mu[x] += a[y * w + x] / h;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) X[y * w + x] = a[y * w + x] - mu[x];
  for (let y = 0; y < h; y++)
    for (let i = 0; i < w; i++) {
      const v = X[y * w + i] / h;
      for (let j = 0; j < w; j++) C[i][j] += v * X[y * w + j];
    }
  let tr = 0;
  for (let i = 0; i < w; i++) tr += C[i][i];
  for (let k = 0; k < K && k < w; k++) {
    let v = Float32Array.from({ length: w }, (_, i) => 1 + Math.sin(i * 1.3 + k)),
      l = 0;
    for (let it = 0; it < 40; it++) {
      const u = C.map((r) => r.reduce((s, c, j) => s + c * v[j], 0));
      l = Math.hypot(...u);
      if (!l) break;
      v = u.map((c) => c / l);
    }
    V.push(v);
    E.push(l);
    for (let i = 0; i < w; i++) for (let j = 0; j < w; j++) C[i][j] -= l * v[i] * v[j];
  }
  let s = 0;
  return { w, h, a, mu, X, V, cum: E.map((l) => (s += l / tr)) };
}
R[5] = () => {
  PC = PC || mkpca();
  const { w, h, a, mu, X, V, cum } = PC,
    k = +$("#k5").value,
    o = new Float32Array(a.length);
  for (let y = 0; y < h; y++) {
    const c = V.slice(0, k).map((v) => {
      let s = 0;
      for (let x = 0; x < w; x++) s += X[y * w + x] * v[x];
      return s;
    });
    for (let x = 0; x < w; x++) {
      let s = mu[x];
      for (let j = 0; j < k; j++) s += c[j] * V[j][x];
      o[y * w + x] = s;
    }
  }
  show($("#a5"), img(a, w, h));
  show($("#b5"), img(o, w, h));
  const c = $("#c5"),
    x = c.getContext("2d");
  x.clearRect(0, 0, 300, 150);
  cum.forEach((v, i) => {
    x.fillStyle = i < k ? "#7c8cff" : "#3b4270";
    x.fillRect(i * 7.4 + 2, 150 - 148 * v, 6, 148 * v);
  });
  x.strokeStyle = "#ff3d71";
  x.beginPath();
  x.moveTo(0, 150 - 148 * 0.9);
  x.lineTo(300, 150 - 148 * 0.9);
  x.stroke();
  const n9 = cum.findIndex((v) => v >= 0.9) + 1;
  $("#i5").textContent =
    `${k} of ${w} components keep ${(100 * cum[k - 1]).toFixed(1)}% of variance · 90% needs ${n9 || ">40"} components (red line = 90%)`;
};
/* ---------- Lab 6 ---------- */
let BX = [],
  DR = null;
const K6 = () =>
  $("#k6")
    .value.split(",")
    .map((s) => s.trim())
    .filter(Boolean);
R[6] = () => {
  const c = $("#a6"),
    s = Math.min(1, 480 / SRC.width),
    W = (c.width = Math.round(SRC.width * s)),
    H = (c.height = Math.round(SRC.height * s)),
    x = c.getContext("2d"),
    cl = K6(),
    sel = $("#c6"),
    v = sel.value;
  if (sel.options.length != cl.length || cl.some((n, i) => sel.options[i].text != n)) {
    sel.innerHTML = cl.map((n) => `<option>${n}</option>`).join("");
    sel.value = v;
  }
  x.drawImage(SRC, 0, 0, W, H);
  x.lineWidth = 2;
  x.font = "13px sans-serif";
  x.fillStyle = "#22e08a";
  x.strokeStyle = "#22e08a";
  [...BX, ...(DR ? [DR] : [])].forEach((b) => {
    x.strokeRect(b.x, b.y, b.w, b.h);
    x.fillText(b.c, b.x + 4, b.y + 13);
  });
  $("#y6").textContent =
    BX.map((b) =>
      [
        Math.max(0, cl.indexOf(b.c)),
        ...[(b.x + b.w / 2) / W, (b.y + b.h / 2) / H, b.w / W, b.h / H].map((n) => n.toFixed(6)),
      ].join(" "),
    ).join("\n") || "labels/train/image.txt\n(draw a box to generate lines)";
  $("#d6").textContent =
    `path: ./dataset\ntrain: images/train\nval: images/val\nnames: {${cl.map((n, i) => i + ": " + n).join(", ")}}`;
};
/* ---------- Lab 7 ---------- */
let SEED = null;
R[7] = () => {
  const d = data(380),
    w = d.width,
    h = d.height,
    g = gray(d),
    m = $("#m7").value,
    tol = +$("#t7").value;
  show($("#a7"), d);
  let o,
    t = "";
  if (m == "otsu") {
    const T = otsu(g);
    o = img(
      g.map((v) => (v > T ? 255 : 0)),
      w,
      h,
    );
    t = `Otsu threshold = ${T} (report: 83 on the dog illustration)`;
  } else if (m == "ad") {
    const I = new Float64Array((w + 1) * (h + 1));
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++)
        I[(y + 1) * (w + 1) + x + 1] =
          g[y * w + x] + I[y * (w + 1) + x + 1] + I[(y + 1) * (w + 1) + x] - I[y * (w + 1) + x];
    o = img(
      g.map((v, p) => {
        const x = p % w,
          y = (p / w) | 0,
          x0 = Math.max(0, x - 15),
          x1 = Math.min(w, x + 16),
          y0 = Math.max(0, y - 15),
          y1 = Math.min(h, y + 16),
          s =
            I[y1 * (w + 1) + x1] -
            I[y0 * (w + 1) + x1] -
            I[y1 * (w + 1) + x0] +
            I[y0 * (w + 1) + x0];
        return v > s / ((x1 - x0) * (y1 - y0)) + 4 ? 255 : 0;
      }),
      w,
      h,
    );
    t = "adaptive mean threshold, 31 × 31 window — responds to local brightness";
  } else if (m == "rg") {
    const s = SEED
        ? Math.min(w - 1, (SEED[0] * w) | 0) + Math.min(h - 1, (SEED[1] * h) | 0) * w
        : (h >> 1) * w + (w >> 1),
      v0 = g[s],
      seen = new Uint8Array(g.length),
      st = [s];
    seen[s] = 1;
    let n = 0;
    o = new ImageData(new Uint8ClampedArray(d.data), w, h);
    while (st.length) {
      const p = st.pop();
      n++;
      o.data.set([255, 61, 113, 255], 4 * p);
      const x = p % w;
      for (const q of [p - 1, p + 1, p - w, p + w]) {
        if (
          q < 0 ||
          q >= g.length ||
          seen[q] ||
          (q == p - 1 && x == 0) ||
          (q == p + 1 && x == w - 1)
        )
          continue;
        if (Math.abs(g[q] - v0) <= tol) {
          seen[q] = 1;
          st.push(q);
        }
      }
    }
    t = `region grown from seed (intensity ${v0 | 0}) · ${n.toLocaleString()} px · tolerance ±${tol}`;
  } else {
    const c = canny(blur(g, w, h, 1), w, h, 80, 150);
    o = new ImageData(new Uint8ClampedArray(d.data), w, h);
    c.forEach((v, p) => {
      if (v) o.data.set([34, 224, 138, 255], 4 * p);
    });
    t = `Canny (80/150) contours: ${c.filter((v) => v).length.toLocaleString()} edge pixels`;
  }
  show($("#b7"), o);
  $("#i7").textContent = t;
};
/* ---------- build UI ---------- */
const nav = $("#nav"),
  main = $("#main");
let cur = 0;
nav.innerHTML =
  `<b>CSST106 Labs</b><a href="#home">Home</a>` +
  L.map((l, i) => `<a href="#lab${i + 1}">Lab ${i + 1}</a>`).join("") +
  `<button id=th>◐ Theme</button>`;
main.innerHTML =
  `<section class="view" id="v0"><div class=hero><span>Laguna State Polytechnic University · College of Computer Studies</span><h1>Perception &amp; Computer Vision<br>Laboratory Portfolio</h1><p>Seven laboratory activities in one place. Every lab has a live, in-browser demo you can run on your own image, plus the report figures, answers and source code.</p><div class=chips><span>${STUDENT.name}</span><span>${STUDENT.section}</span><span>CSST106</span><a class=btn style="color:#fff;border-color:#fff8" href="${STUDENT.repo}" target=_blank rel=noopener>GitHub repository ↗</a></div></div><div class=grid>` +
  L.map(
    (l, i) =>
      `<a class="card lc" href="#lab${i + 1}"><small>LAB ${String(i + 1).padStart(2, "0")}</small><br><i>${l.i}</i><h3>${l.t}</h3><p>${l.s}</p></a>`,
  ).join("") +
  `</div></section>` +
  L.map((l, i) => {
    const n = i + 1;
    return `<section class="view" id="v${n}"><small style="color:var(--ac);font-weight:700;letter-spacing:.08em">LABORATORY ${String(n).padStart(2, "0")}</small><h2>${l.i} ${l.t}</h2><p class=sub>${l.o}</p>
<div class=tabs><button class="on" data-p=0>▶ Live demo</button><button data-p=1>🖼 Report figures</button><button data-p=2>❓ Questions &amp; answers</button><button data-p=3>{ } Code</button></div>
<div class="pane on card"><div class=ctl><label class=btn>⬆ Use my own image<input type=file accept="image/*" class=up hidden></label><button class=b onclick="custom=0;setSample(SAMPLE[cur])">Sample image</button></div>${l.d}</div>
<div class=pane><div class=figs>${l.f.map(([k, c]) => `<figure><img src="${IM[k] || ""}" alt="${c}" loading=lazy><figcaption>${c}</figcaption></figure>`).join("")}</div></div>
<div class=pane>${l.qa.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}<div class=note><b>Conclusion.</b> ${l.c}</div></div>
<div class=pane><pre>${l.code.replace(/</g, "&lt;")}</pre><p class=sub style="margin-top:10px">Full notebook: CSST106_Lab_0${n}${n == 1 ? "" : "_Colab.ipynb"}</p></div></section>`;
  }).join("");
$$(".tabs").forEach(
  (t) =>
    (t.onclick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      [...t.children].forEach((x) => x.classList.toggle("on", x == b));
      const p = [...t.parentNode.querySelectorAll(":scope>.pane")];
      p.forEach((x, i) => x.classList.toggle("on", i == +b.dataset.p));
      if (b.dataset.p == 0) run();
    }),
);
function go() {
  const m = /lab(\d)/.exec(location.hash);
  cur = m && +m[1] >= 1 && +m[1] <= 7 ? +m[1] : 0;
  $$(".view").forEach((v, i) => v.classList.toggle("on", i == cur));
  $$("nav a").forEach((a, i) => a.classList.toggle("on", i == cur));
  scrollTo(0, 0);
  if (cur && !custom && SKEY != SAMPLE[cur]) setSample(SAMPLE[cur]);
  else run();
}
function run() {
  if (cur && R[cur]) setTimeout(R[cur], 0);
}
addEventListener("hashchange", go);
addEventListener("src", () => {
  BX = [];
  SEED = null;
  run();
});
main.addEventListener("input", (e) => {
  if (e.target.classList.contains("up")) {
    if (e.target.files[0]) up(e.target.files[0]);
    return;
  }
  run();
});
const cv6 = () => $("#a6");
let dn = false;
main.addEventListener("pointerdown", (e) => {
  if (e.target.id != "a6") return;
  const c = e.target,
    r = c.getBoundingClientRect();
  dn = [((e.clientX - r.left) * c.width) / r.width, ((e.clientY - r.top) * c.height) / r.height];
  c.setPointerCapture(e.pointerId);
});
main.addEventListener("pointermove", (e) => {
  if (!dn || e.target.id != "a6") return;
  const c = e.target,
    r = c.getBoundingClientRect(),
    x = ((e.clientX - r.left) * c.width) / r.width,
    y = ((e.clientY - r.top) * c.height) / r.height;
  DR = {
    x: Math.min(dn[0], x),
    y: Math.min(dn[1], y),
    w: Math.abs(x - dn[0]),
    h: Math.abs(y - dn[1]),
    c: $("#c6").value,
  };
  R[6]();
});
main.addEventListener("pointerup", (e) => {
  if (!dn) return;
  if (DR && DR.w > 4 && DR.h > 4) BX.push(DR);
  dn = false;
  DR = null;
  R[6]();
});
main.addEventListener("click", (e) => {
  const id = e.target.id;
  if (id == "u6") {
    BX.pop();
    R[6]();
  }
  if (id == "x6") {
    BX = [];
    R[6]();
  }
  if (id == "y6b")
    navigator.clipboard && navigator.clipboard.writeText($("#y6").textContent).catch(() => {});
  if (id == "a7") {
    const r = e.target.getBoundingClientRect();
    SEED = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
    $("#m7").value = "rg";
    R[7]();
  }
  if (e.target.closest(".figs img")) {
    $("#lb img").src = e.target.src;
    $("#lb").classList.add("on");
  }
});
$("#lb").onclick = () => $("#lb").classList.remove("on");
$("#th").onclick = () => {
  const d = document.documentElement,
    dark = d.dataset.theme
      ? d.dataset.theme == "dark"
      : matchMedia("(prefers-color-scheme:dark)").matches;
  d.dataset.theme = dark ? "light" : "dark";
};
const io = new IntersectionObserver((es) =>
  es.forEach((e) => {
    if (e.isIntersecting)
      setTimeout(() => e.target.classList.add("sh"), 60 * [...$$(".lc")].indexOf(e.target));
  }),
);
function obs() {
  $$(".lc").forEach((c) => io.observe(c));
}
obs();
$$(".lc").forEach((c) => {
  c.onmousemove = (e) => {
    const r = c.getBoundingClientRect(),
      x = (e.clientX - r.left) / r.width - 0.5,
      y = (e.clientY - r.top) / r.height - 0.5;
    c.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-3px)`;
  };
  c.onmouseleave = () => (c.style.transform = "");
});
go();
