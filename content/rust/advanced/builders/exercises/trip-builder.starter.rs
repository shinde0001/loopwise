use std::io;

// Every line is one trip: settings separated by semicolons, in any order,
// such as from=North Pier;to=Reed Point;stop=Ash Bay;minutes=90
// Write a TripBuilder (minutes default 60, any number of stops) and
// a build that gives back a Result<Trip, String>.
fn main() {
    let count: usize = read_line().parse().unwrap();
    for _ in 0..count {
        let line = read_line();
        println!("Refused: not done yet: {}", line);
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
