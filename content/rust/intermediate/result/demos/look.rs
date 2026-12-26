fn main() {
    let good: Result<u32, _> = "120".parse();
    let bad: Result<u32, _> = "twelve".parse();
    println!("{:?}", good);
    println!("{:?}", bad);
    println!("{} {}", good.is_ok(), bad.is_err());
}
