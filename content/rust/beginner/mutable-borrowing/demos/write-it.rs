fn main() {
    let mut cars = 0;
    add_cars(&mut cars, 4);
    println!("Cars on board: {}", cars);
}

fn add_cars(count: &mut u32, more: u32) {
    *count += more;
}
