use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let first: i32 = line.trim().parse().unwrap();
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let every: i32 = line.trim().parse().unwrap();

    println!("First at {}:00, then every {} hours", first, every);
    for hour in (first..=21).step_by(every as usize) {
        println!("Departure {}:00", hour);
    }
}
