fn main() {
    let first: u8 = "200".parse().unwrap();
    let second: u8 = "100".parse().unwrap();
    let mut total: u8 = 0;
    total += first;
    total += second;
    println!("{}", total);
}
