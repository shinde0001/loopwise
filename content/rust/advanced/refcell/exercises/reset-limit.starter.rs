use std::cell::RefCell;
use std::io;
use std::rc::Rc;

struct Boat {
    delay: u32,
}

fn main() {
    let n: usize = read_line().parse().unwrap();
    let heron = Rc::new(RefCell::new(Boat { delay: 0 }));
    let board = Rc::clone(&heron);
    for _ in 0..n {
        let minutes: u32 = read_line().parse().unwrap();
        let boat = heron.borrow();
        let total = boat.delay + minutes;
        if total > 60 {
            println!("reset at {}", total);
            heron.borrow_mut().delay = 0;
        } else {
            println!("now {}", total);
            heron.borrow_mut().delay = total;
        }
    }
    println!("Heron: {}", board.borrow().delay);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
