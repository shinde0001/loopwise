unsafe fn first_unchecked(list: &[u32]) -> u32 {
    *list.get_unchecked(0)
}

fn main() {
    let fares = [450, 600, 700];
    let x = first_unchecked(&fares);
    println!("{}", x);
}
