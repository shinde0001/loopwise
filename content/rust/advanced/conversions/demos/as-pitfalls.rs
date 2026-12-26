fn main() {
    let big: i32 = 300;
    let negative: i32 = -1;
    let part: f64 = 3.99;
    println!("{}", big as u8);
    println!("{}", negative as u32);
    println!("{}", part as i32);
    println!("{:?}", u8::try_from(big));
    println!("{:?}", u32::try_from(negative).is_err());
}
