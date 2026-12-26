fn main() {
    let trips = vec![120, 45, 210];
    let mut it = trips.iter();
    let mut n = 0;
    while let Some(_) = it.next() {
        n += 1;
    }
    println!("Counted: {}", n);
    println!("Then: {:?}", it.next());
    println!("A new one: {:?}", trips.iter().next());
}
