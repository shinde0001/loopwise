use std::io;

fn main() {
    let mut tickets = 0;
    let mut total = 0;
    loop {
        let mut line = String::new();
        io::stdin().read_line(&mut line).unwrap();
        let fare: i32 = line.trim().parse().unwrap();
        if fare == 0 {
            break;
        }
        tickets += 1;
        total += fare;
    }
    println!("Tickets: {}", tickets);
    println!("Total: {} cents", total);
}
