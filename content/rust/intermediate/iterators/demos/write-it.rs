fn main() {
    let mut fares = vec![450, 250, 900];
    for f in fares.iter_mut() {
        *f += 20;
    }
    println!("{:?}", fares);
    let mut it = fares.iter();
    println!("First: {:?}", it.next());
}
