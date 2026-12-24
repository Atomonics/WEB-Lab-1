// ЛР1. Фото автора остаётся в текущем браузере. Сичкар С. А.
const target=document.querySelector('#portrait-content');
function displayAvatar(src) {
 const img=new Image();
 img.alt='Сичкар Савелий Александрович';
 img.src=src;
 target.replaceChildren(img);
}
try {
 const src=localStorage.getItem('cityAuthor');
 if(src && /^data:image[/]jpeg;base64,/.test(src))displayAvatar(src);
} catch {}
document.querySelector('#avatar').onchange=async e=>{
 const file=e.target.files[0];
 if(!file || !['image/png','image/jpeg','image/webp'].includes(file.type))return;
 const img=await createImageBitmap(file);
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=420;
 const side=Math.min(img.width,img.height);
 canvas.getContext('2d').drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,420,420);
 img.close();
 const src=canvas.toDataURL('image/jpeg',.9);
 displayAvatar(src);
 try {localStorage.setItem('cityAuthor',src)} catch {}
};
