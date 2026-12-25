fn main() {
    let fares = vec![450, 250];
    let position: usize = "5".parse().unwrap();
    let fare = fares.get(position).unwrap();
    println!("{}", fare);
}
