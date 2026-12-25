fn main() {
    let mut waves = vec![95, 160, 80, 120, 80];
    println!("Measured: {:?}", waves);
    waves.sort();
    println!("Sorted:   {:?}", waves);
}
