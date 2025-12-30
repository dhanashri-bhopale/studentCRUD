import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Istd } from '../model/students';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-students',
  templateUrl: './students.component.html',
  styleUrls: ['./students.component.scss']
})
export class StudentsComponent implements OnInit {

  constructor(
    private _matSnackBar : MatSnackBar,

    private _matDialog : MatDialog

  ) { }

  ngOnInit(): void {
  }

  stdArr: Array<Istd> = [
  {
    fname: "Amit",
    lname: "Sharma",
    email: "amit.sharma@gmail.com",
    contact: "9876543210",
    id: '123'
  },
  {
    fname: "Priya",
    lname: "Patel",
    email: "priya.patel@gmail.com",
    contact: "9123456780",
    id: '124'
  },
  {
    fname: "Rahul",
    lname: "Verma",
    email: "rahul.verma@gmail.com",
    contact: "9988776655",
    id: '125'
  },
  {
    fname: "Sneha",
    lname: "Kulkarni",
    email: "sneha.kulkarni@gmail.com",
    contact: "9012345678",
    id: '126'
  },
  {
    fname: "Arjun",
    lname: "Mehta",
    email: "arjun.mehta@gmail.com",
    contact: "9098765432",
    id: '127'
  }
];

isInEdit: boolean = false;

@ViewChild('fname') fname! : ElementRef;
@ViewChild('lname') lname! : ElementRef;
@ViewChild('email') email! : ElementRef;
@ViewChild('contact') contact! : ElementRef;

onAdd(){
  if(this.fname.nativeElement.value.length,
    this.lname.nativeElement.value.length,
    this.email.nativeElement.value.length,
    this.contact.nativeElement.value.length
     > 0){
    let stdObj: Istd ={
    fname: this.fname.nativeElement.value,
    lname: this.lname.nativeElement.value,
    email: this.email.nativeElement.value,
    contact: this.contact.nativeElement.value,
    id: Date.now().toString()
  }
  console.log(stdObj)

  this.stdArr.push(stdObj)

  this.fname.nativeElement.value = '';
  this.lname.nativeElement.value = ''
  this.email.nativeElement.value = ''
  this.contact.nativeElement.value = ''

  this._matSnackBar.open(`Student Named '${stdObj.fname} ${stdObj.lname}' Added Successfully`, 'close', {
    duration: 3000
  })
  }
}

trackById(index: number, std: Istd){
  return std.id
}

onRemove(id: string){
  // console.log(std)

  // let getIndex = this.stdArr.findIndex(s => s.id === std.id)
  // this.stdArr.splice(getIndex, 1)

  let matConfig = new MatDialogConfig;
  matConfig.disableClose = true
  matConfig.width = '300px'

  let matDialogRef = this._matDialog.open(GetConfirmComponent, matConfig)
  matDialogRef.afterClosed()
    .subscribe(res =>{
      console.log(res)
      if(res){
        let getIndex = this.stdArr.findIndex(s => s.id === id)
        let std = this.stdArr.splice(getIndex, 1)

        this._matSnackBar.open(`Student Named '${std[0].fname} ${std[0].lname}' Removed Successfully`, 'close', {
          duration: 3000
        })
      }
    })
}

editId: string = ''
onEdit(std: Istd){
  this.fname.nativeElement.value = std.fname
  this.lname.nativeElement.value = std.lname
  this.email.nativeElement.value = std.email
  this.contact.nativeElement.value = std.contact
  this.editId = std.id

  this.isInEdit = true
}

onUpdate(){
  let updatedObj: Istd = {
    fname: this.fname.nativeElement.value,
    lname: this.lname.nativeElement.value,
    email: this.email.nativeElement.value,
    contact: this.contact.nativeElement.value,
    id: this.editId
  }

  let getIndex = this.stdArr.findIndex(s => s.id === this.editId)
  this.stdArr[getIndex]= updatedObj

  this.isInEdit = false

  this.fname.nativeElement.value = ''
  this.lname.nativeElement.value = ''
  this.email.nativeElement.value = ''
  this.contact.nativeElement.value = ''

  this._matSnackBar.open(`Student '${updatedObj.fname} ${updatedObj.lname}' Updated Successfully`, 'close', {
    duration: 3000
  })
}

}
