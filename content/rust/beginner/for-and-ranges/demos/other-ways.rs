fn main() {
    for n in (1..=5).rev() {
        print!("{} ", n);
    }
    println!();
    for minute in (0..60).step_by(15) {
        print!("{} ", minute);
    }
    println!();
}
