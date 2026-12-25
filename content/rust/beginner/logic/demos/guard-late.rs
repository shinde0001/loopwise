fn main() {
    let trips: i32 = "0".parse().unwrap();
    let total = 120;
    if total / trips > 50 && trips > 0 {
        println!("Busy day");
    }
}
