use std::cell::RefCell;
use std::io;
use std::rc::Rc;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let delay = Rc::new(RefCell::new(0u32));
    let ash_bay = Rc::clone(&delay);
    let old_mill = Rc::clone(&delay);
    for _ in 0..n {
        let minutes: u32 = read_line().parse().unwrap();
        *delay.borrow_mut() += minutes;
    }
    println!("Ash Bay sees {} minutes", ash_bay.borrow());
    println!("Old Mill sees {} minutes", old_mill.borrow());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
