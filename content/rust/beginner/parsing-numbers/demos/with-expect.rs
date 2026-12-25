fn main() {
    let line = "three";
    let adults: u32 = line.trim().parse().expect("adults: not a whole number");
    println!("Adults: {}", adults);
}
