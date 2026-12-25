fn main() {
    let ferry = String::from("Lake Spirit");
    print_ticket(&ferry);
    print_ticket(&ferry);
    let long = is_long(&ferry);
    println!("Board: {} (long name: {})", ferry, long);
}

fn print_ticket(name: &String) {
    println!("Ticket for {}", name);
}

fn is_long(name: &String) -> bool {
    name.len() > 10
}
