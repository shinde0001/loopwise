fn main() {
    trip("North Pier", "Old Mill");
    trip("Old Mill", "North Pier");
}

fn trip(from: &str, to: &str) {
    println!("From {} to {}", from, to);
}
