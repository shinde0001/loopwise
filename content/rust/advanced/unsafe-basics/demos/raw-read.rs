fn main() {
    let seats = 120;
    let pointer = &seats as *const i32;
    println!("a pointer was made, and nothing was read yet");
    let value = unsafe { *pointer };
    println!("{}", value);
}
