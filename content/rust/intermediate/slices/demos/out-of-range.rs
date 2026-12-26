fn main() {
    let fares = vec![450, 600, 250];
    let count: usize = "5".parse().unwrap();
    println!("{:?}", &fares[..count]);
}
