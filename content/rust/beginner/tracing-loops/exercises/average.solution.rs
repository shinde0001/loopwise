use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let count: i32 = line.trim().parse().unwrap();

    let mut total = 0;
    for _ in 0..count {
        let mut line = String::new();
        io::stdin().read_line(&mut line).unwrap();
        let people: i32 = line.trim().parse().unwrap();
        total += people;
    }
    println!("Total: {}", total);
    println!("Average: {}", total / count);
}
