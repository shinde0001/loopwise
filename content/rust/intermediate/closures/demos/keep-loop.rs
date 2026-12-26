fn is_busy(passengers: u32, limit: u32) -> bool {
    passengers > limit
}

fn main() {
    let limit = 100;
    let trips = vec![120, 45, 210, 98, 101];
    let mut kept = Vec::new();
    for p in &trips {
        if is_busy(*p, limit) {
            kept.push(*p);
        }
    }
    println!("{:?}", kept);
}
