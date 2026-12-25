use std::io;

fn main() {
    let tickets = vec![1203, 1187, 1250, 1199, 1301];

    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let wanted: u32 = line.trim().parse().unwrap();

    let mut found = false;
    let mut position = 0;
    for i in 0..tickets.len() {
        if tickets[i] == wanted {
            found = true;
            position = i;
            break;
        }
    }
    if found {
        println!("Ticket {} was number {} of the day", wanted, position + 1);
    } else {
        println!("Ticket {} was not sold", wanted);
    }
}
