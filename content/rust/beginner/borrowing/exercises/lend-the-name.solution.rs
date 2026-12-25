fn main() {
    let ferry = String::from("Morning Star");
    print_ticket(&ferry);
    println!("Board: {}", ferry);
}

fn print_ticket(name: &String) {
    println!("Ticket for {}", name);
}
