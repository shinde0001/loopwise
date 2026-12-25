use std::io;

fn main() {
    let seats = 120;

    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let waiting: i32 = line.trim().parse().unwrap();

    let mut carried = 0;
    let mut trips = 0;
    while carried < waiting {
        carried += seats;
        trips += 1;
    }
    println!("Trips: {}", trips);
}
