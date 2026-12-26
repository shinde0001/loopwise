fn main() {
    let trips = vec![120, 45, 210, 98, 101];
    let found = trips
        .iter()
        .map(|p| {
            println!("asked: {}", p);
            p
        })
        .any(|p| *p > 200);
    println!("{}", found);
}
