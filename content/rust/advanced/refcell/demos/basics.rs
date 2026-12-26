use std::cell::RefCell;

fn main() {
    let delay = RefCell::new(10);
    println!("{}", delay.borrow());
    *delay.borrow_mut() += 5;
    println!("{}", delay.borrow());
    {
        let mut change = delay.borrow_mut();
        *change *= 2;
    }
    println!("{:?}", delay);
}
