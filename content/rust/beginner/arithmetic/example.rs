use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).expect("could not read");
    let adult: u32 = line.trim().parse().expect("not a whole number");
    let child = adult / 2;
    let left_over = adult % 2;
    println!("Adult: {} cents", adult);
    println!("Child: {} cents, {} left over", child, left_over);
    println!("Adult in full: {}.{:02}", adult / 100, adult % 100);
    let minutes = 135;
    println!("Crossing: {} h {} min", minutes / 60, minutes % 60);
}
