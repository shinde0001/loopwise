fn main() {
    for row in 1..=4 {
        for _ in 1..=row {
            print!("#");
        }
        println!();
    }
}
