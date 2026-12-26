fn main() {
    let trips = vec![120, 45, 210];
    let a: Vec<&u32> = trips.iter().filter(|p| **p > 100).collect();
    let b: Vec<u32> = trips.iter().copied().filter(|p| *p > 100).collect();
    println!("{:?} {:?}", a, b);
}
