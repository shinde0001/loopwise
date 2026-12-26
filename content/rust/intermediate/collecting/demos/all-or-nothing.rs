fn main() {
    let good: Result<Vec<u32>, _> = "120 45 210".split(' ').map(|w| w.parse::<u32>()).collect();
    let bad: Result<Vec<u32>, _> = "120 forty 210".split(' ').map(|w| w.parse::<u32>()).collect();
    println!("{:?}", good);
    println!("{:?}", bad.is_err());
}
