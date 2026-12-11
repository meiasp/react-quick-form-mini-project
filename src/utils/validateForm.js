const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateForm(formData){
    const errors = {};
    if(formData.username.trim() === ""){ //if blank
        errors.username = "โปรดใส่ชื่อของคุณ" //{username: "โปรดใส่ชื่อของคุณ"}
    }
    if(formData.email.trim() === ""){
        errors.email = "โปรดใส่อีเมลของคุณ"
    } else if (!EMAIL_PATTERN.test(formData.email.trim())){
        errors.email = "รูปแบบอีเมลไม่ถูกต้อง"
    }
    if(formData.movie.trim() === ""){
        errors.movie = "กรุณาเลือกหนังที่คุณชอบ"
    }
    return errors;
}