fn main() {
    let fares = vec![450, 250, 900];
    show_first(&fares);
    println!("Still mine: {:?}", fares);
}

fn show_first(list: &Vec<u32>) {
    println!("{} fares, the first is {}", list.len(), list[0]);
}
