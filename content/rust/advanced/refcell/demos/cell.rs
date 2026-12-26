use std::cell::Cell;

fn main() {
    let sold = Cell::new(0);
    let counter = &sold;
    counter.set(counter.get() + 1);
    counter.set(counter.get() + 1);
    println!("{}", sold.get());
}
