fn main() {
    let capacity = 100;
    let boarded = [100, 41, 76, 100, 25, 93];
    for number in boarded {
        let y = u8::from(number >= capacity);
        println!("boarded {:3} -> y = {}", number, y);
    }
}
