fn main() {
    let count = 7;
    show(20);
    println!("main: {}", count);
}

fn show(count: u32) {
    println!("show: {}", count);
}
