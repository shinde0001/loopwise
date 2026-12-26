fn main() {
    let mut fares = vec![450, 600, 250, 900, 700];
    fares[..3].sort();
    for f in &mut fares[3..] {
        *f += 50;
    }
    println!("{:?}", fares);
}
