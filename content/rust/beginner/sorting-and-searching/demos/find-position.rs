fn main() {
    let tickets = vec![1203, 1187, 1250, 1199];
    let wanted = 1250;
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
        println!("Ticket {} is at position {}", wanted, position);
    } else {
        println!("Ticket {} was not sold", wanted);
    }
}
