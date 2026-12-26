fn main() {
    let trips = vec![120, 45, 210, 98, 101];
    let fare = 450;
    let mut busy_cents = Vec::new();
    for p in &trips {
        if *p > 100 {
            busy_cents.push(*p * fare);
            if busy_cents.len() == 2 {
                break;
            }
        }
    }
    println!("{:?}", busy_cents);
}
