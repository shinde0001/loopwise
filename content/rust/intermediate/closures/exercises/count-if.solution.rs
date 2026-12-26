use std::io;

fn count_if(trips: &[u32], test: impl Fn(u32) -> bool) -> usize {
    let mut n = 0;
    for p in trips {
        if test(*p) {
            n += 1;
        }
    }
    n
}

fn main() {
    let limit: u32 = read_line().parse().unwrap();
    let line = read_line();
    let mut trips = Vec::new();
    for word in line.split_whitespace() {
        trips.push(word.parse::<u32>().unwrap());
    }
    println!("Busy: {}", count_if(&trips, |p| p > limit));
    println!("Nearly empty: {}", count_if(&trips, |p| p < 10));
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
