use std::io;

// Count in a `static` how often is_big was called. Do it without `static mut` and without unsafe.
fn is_big(fare: u32) -> bool {
    fare > 100
}

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut big = 0;
    for _ in 0..n {
        let fare: u32 = read_line().parse().unwrap();
        if is_big(fare) {
            big += 1;
        }
    }
    println!("big {}", big);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
