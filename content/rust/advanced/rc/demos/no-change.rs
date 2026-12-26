use std::rc::Rc;

fn main() {
    let seats = Rc::new(Vec::from([80, 120]));
    let other = Rc::clone(&seats);
    other.push(60);
    println!("{}", seats.len());
}
