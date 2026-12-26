use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut fares: Vec<u32> = Vec::new();
    for _ in 0..n {
        fares.push(read_line().parse().unwrap());
    }

    // Add up the fares by walking a raw pointer: as_ptr, then add(i) for each place.
    println!("{} fares", fares.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
