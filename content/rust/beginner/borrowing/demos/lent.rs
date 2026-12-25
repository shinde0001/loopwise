fn main() {
    let ferry = String::from("Lake Spirit");
    print_ticket(&ferry);
    println!("Board: {}", ferry);
}

fn print_ticket(name: &String) {
    println!("Ticket for {}", name);
}
