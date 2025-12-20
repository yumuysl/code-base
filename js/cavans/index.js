const colorPicker = document.querySelector("input");
const cvs = document.querySelector("canvas");
const ctx = cvs.getContext("2d");

function init() {
  const w = 1000,
    h = 800;
  cvs.width = w * devicePixelRatio;
  cvs.height = h * devicePixelRatio;
  cvs.style.width = w + "px";
  cvs.style.height = h + "px";
}

init();

const shapes = [];

//长方形
class Rectangle {
  constructor(color, startX, startY) {
    this.color = color;
    this.startX = startX;
    this.startY = startY;
    this.endY = startY;
    this.endX = startX;
  }

  get minX() {
    return Math.min(this.startX, this.endX);
  }
  get maxX() {
    return Math.max(this.startX, this.endX);
  }
  get minY() {
    return Math.min(this.startY, this.endY);
  }
  get maxY() {
    return Math.max(this.startY, this.endY);
  }

  draw() {
    //连线
    ctx.beginPath();
    ctx.moveTo(this.minX * devicePixelRatio, this.minY * devicePixelRatio);
    ctx.lineTo(this.maxX * devicePixelRatio, this.minY * devicePixelRatio);
    ctx.lineTo(this.maxX * devicePixelRatio, this.maxY * devicePixelRatio);
    ctx.lineTo(this.minX * devicePixelRatio, this.maxY * devicePixelRatio);
    ctx.lineTo(this.minX * devicePixelRatio, this.minY * devicePixelRatio);
    //填充绘制，描边
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.strokeStyle = "#f00";
    ctx.lineCap = "square";
    ctx.lineWidth = 3 * devicePixelRatio;
    ctx.stroke();
  }

  isInside(x, y) {
    return x >= this.minX && x <= this.maxX && y >= this.minY && y <= this.maxY;
  }
}

//圆
class Circle {
  constructor(color, startX, startY, R) {
    this.color = color;
    this.startX = startX;
    this.startY = startY;
    this.R = R;
  }
}

cvs.onmousedown = (e) => {
  const rect = cvs.getBoundingClientRect(); // 获取canvas画布信息
  const clickX = e.clientX - rect.left;
  const clickY = e.clientY - rect.top;
  const shape = getShape(clickX, clickY);
  if (shape) {
    //拖动
    const { startX, startY, endX, endY } = shape;
    window.onmousemove = (e) => {
      //鼠标移动距离
      const disX = e.clientX - rect.left - clickX;
      const disY = e.clientY - rect.top - clickY;
      shape.startX = startX + disX;
      shape.startY = startY + disY;
      shape.endX = endX + disX;
      shape.endY = endY + disY;
    };
  } else {
    //新建
    const shape = new Rectangle(colorPicker.value, clickX, clickY);
    shapes.push(shape);
    window.onmousemove = (e) => {
      shape.endX = e.clientX - rect.left;
      shape.endY = e.clientY - rect.top;
    };
  }
  window.onmouseup = (e) => {
    window.onmousemove = null;
    window.onmouseup = null;
  };
};

function getShape(x, y) {
  for (let index = shapes.length - 1; index >= 0; index--) {
    if (shapes[index].isInside(x, y)) {
      return shapes[index];
    }
  }
  return null;
}

function draw() {
  requestAnimationFrame(draw);
  ctx.clearRect(0, 0, cvs.width, cvs.height);
  for (const s of shapes) {
    s.draw();
  }
}

draw();
