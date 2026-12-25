use std::io;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let tickets: i32 = line.trim().parse().unwrap();

    let mut total = 0;
    let mut highest = 0;
    for _ in 0..tickets {
        let mut line = String::new();
        io::stdin().read_line(&mut line).unwrap();
        let fare: i32 = line.trim().parse().unwrap();
        total += fare;
        if fare > highest {
            highest = fare;
        }
    }
    println!("Tickets: {}", tickets);
    println!("Total: {} cents", total);
    println!("Highest: {} cents", highest);
}
