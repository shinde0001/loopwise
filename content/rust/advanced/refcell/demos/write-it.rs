use std::cell::RefCell;
use std::rc::Rc;

struct Boat {
    name: String,
    delay: u32,
}

fn late(boat: &Rc<RefCell<Boat>>, minutes: u32) {
    boat.borrow_mut().delay += minutes;
}

fn main() {
    let heron = Rc::new(RefCell::new(Boat { name: String::from("Heron"), delay: 0 }));
    let board = vec![Rc::clone(&heron), Rc::clone(&heron)];
    late(&board[0], 10);
    late(&board[1], 5);
    for boat in &board {
        println!("{} is {} minutes late", boat.borrow().name, boat.borrow().delay);
    }
}
