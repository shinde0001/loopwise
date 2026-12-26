struct Ferry {
    docked: bool,
    sailing: bool,
    boarded: u32,
}

fn main() {
    let mut ferry = Ferry { docked: true, sailing: false, boarded: 0 };
    ferry.sailing = true;
    ferry.boarded += 12;
    println!("docked: {}, sailing: {}, on board: {}", ferry.docked, ferry.sailing, ferry.boarded);
}
