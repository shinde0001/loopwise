fn main() {
    let a: Result<u32, _> = "42".parse();
    let b: Result<u32, _> = "4.2".parse();
    let c: Result<u8, _> = "300".parse();
    let d: Result<f64, _> = "4.2".parse();
    println!("{:?}", a);
    println!("{:?}", b);
    println!("{:?}", c);
    println!("{:?}", d);
}
