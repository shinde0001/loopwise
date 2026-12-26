fn main() {
    let trips = vec![120, 45, 210];

    for p in trips.iter() {
        println!("for: {}", p);
    }

    let mut it = trips.iter();
    while let Some(p) = it.next() {
        println!("while let: {}", p);
    }
}
