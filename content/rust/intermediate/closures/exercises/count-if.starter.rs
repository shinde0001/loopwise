use std::io;

fn count_if(trips: &[u32]) -> usize {
    trips.len()
}

fn main() {
    let limit: u32 = read_line().parse().unwrap();
    let line = read_line();
    let mut trips = Vec::new();
    for word in line.split_whitespace() {
        trips.push(word.parse::<u32>().unwrap());
    }
    println!("Busy: {} (limit {})", count_if(&trips), limit);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
