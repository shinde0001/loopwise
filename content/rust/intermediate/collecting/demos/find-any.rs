fn main() {
    let trips = vec![120, 45, 210, 98, 101];
    println!("{:?}", trips.iter().find(|p| **p > 200));
    println!("{:?}", trips.iter().position(|p| *p > 200));
    println!("{}", trips.iter().any(|p| *p > 200));
    println!("{}", trips.iter().all(|p| *p > 40));
    println!("{:?}", trips.iter().find(|p| **p > 500));
}
