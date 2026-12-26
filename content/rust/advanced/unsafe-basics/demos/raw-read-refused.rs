fn main() {
    let seats = 120;
    let pointer = &seats as *const i32;
    let value = *pointer;
    println!("{}", value);
}
