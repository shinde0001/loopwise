fn main() {
    let mut sold = 0;
    sell(&mut sold);
    sell(&mut sold);
    sell(&mut sold);
    println!("Tickets sold: {}", sold);
}

fn sell(count: &mut u32) {
    *count += 1;
}
